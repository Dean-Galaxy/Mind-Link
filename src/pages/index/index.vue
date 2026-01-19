<template>
  <view class="chat-page">
    <!-- Resonance Bar -->
    <ResonanceBar :score="userState.resonanceScore" />

    <!-- Fog Container Background -->
    <FogContainer :mood="currentMood" />

    <!-- Chat Messages -->
    <scroll-view
      class="chat-messages"
      scroll-y
      :scroll-top="scrollTop"
      :scroll-with-animation="true"
      @scrolltolower="loadMoreMessages"
    >
      <view class="messages-container">
        <MessageBubble
          v-for="(message, index) in messages"
          :key="index"
          :role="message.role"
          :content="message.content"
          :type="message.type"
          :audio-url="message.audioUrl"
          :is-thinking="message.isThinking"
        />
      </view>
    </scroll-view>

    <!-- Input Bar -->
    <InputBar
      :show-voice="userState.isAwakened"
      :voice-enabled="userState.isAwakened"
      @send="handleSendMessage"
      @voice="handleVoiceInput"
    />

    <!-- SOS Card (shown when risk detected) -->
    <SOSCard v-if="showSOSCard" @close="showSOSCard = false" />

    <!-- Awakening Modal -->
    <AwakeningModal
      :visible="showAwakeningModal"
      :avatar-id="assignedAvatarId"
      @close="handleAwakeningClose"
    />
  </view>
</template>

<script setup lang="ts">
import { ref, reactive, computed, onMounted } from 'vue'
import FogContainer from '@/components/FogContainer/FogContainer.vue'
import ResonanceBar from '@/components/ResonanceBar/ResonanceBar.vue'
import MessageBubble from '@/components/MessageBubble/MessageBubble.vue'
import InputBar from '@/components/InputBar/InputBar.vue'
import SOSCard from '@/components/SOSCard/SOSCard.vue'
import AwakeningModal from '@/components/AwakeningModal/AwakeningModal.vue'
import { initCloudBase, callCloudFunction } from '@/utils/cloudbase'
import { getUser, addChatMessage, getChatHistory } from '@/utils/db'

interface Message {
  role: 'user' | 'assistant'
  content: string
  type?: 'text' | 'audio'
  audioUrl?: string
  isThinking?: boolean
}

const userState = reactive({
  resonanceScore: 0,
  isAwakened: false,
  openid: ''
})

const messages = ref<Message[]>([])
const scrollTop = ref(0)
const showSOSCard = ref(false)
const currentMood = ref<'calm' | 'sad' | 'happy' | 'angry' | 'neutral'>('neutral')
const userMessageCount = ref(0) // 跟踪用户消息数量
const showAwakeningModal = ref(false)
const assignedAvatarId = ref('')

onMounted(async () => {
  // Initialize CloudBase
  initCloudBase()

  // Get user info
  try {
    const loginRes = await uni.login()
    // In production, you would get openid from backend
    // For now, we'll use a placeholder
    userState.openid = 'placeholder_openid'

    // Load user data
    const user = await getUser(userState.openid)
    if (user) {
      userState.resonanceScore = user.resonance_score || 0
      userState.isAwakened = user.state === 'awakened'
      assignedAvatarId.value = user.assigned_avatar_id || ''
      
      // If user is awakened but hasn't seen the modal, show it
      if (userState.isAwakened && !user.has_seen_awakening) {
        showAwakeningModal.value = true
      }
    }

    // Load chat history
    const history = await getChatHistory(userState.openid)
    messages.value = history.map((msg: any) => ({
      role: msg.role,
      content: msg.content,
      type: msg.message_type,
      audioUrl: msg.audio_url
    }))
  } catch (error) {
    console.error('初始化失败:', error)
  }
})

const handleSendMessage = async (text: string) => {
  // Add user message immediately
  const userMessage: Message = {
    role: 'user',
    content: text,
    type: 'text'
  }
  messages.value.push(userMessage)
  scrollToBottom()

  // Save to database
  await addChatMessage(userState.openid, 'text', 'user', text)

  // Show thinking indicator
  const thinkingMessage: Message = {
    role: 'assistant',
    content: '',
    isThinking: true
  }
  messages.value.push(thinkingMessage)
  scrollToBottom()

  try {
    // Call chat agent cloud function
    const response = await callCloudFunction<{
      success: boolean
      content: string
      risk?: boolean
      sentiment?: string
    }>('chat_agent', {
      message: text,
      user_openid: userState.openid
    })

    // Remove thinking indicator
    messages.value.pop()

    if (response.risk) {
      // Show SOS card
      showSOSCard.value = true
      return
    }

    // Add AI response
    const aiMessage: Message = {
      role: 'assistant',
      content: response.content,
      type: 'text'
    }
    messages.value.push(aiMessage)

    // Save to database
    await addChatMessage(
      userState.openid,
      'text',
      'assistant',
      response.content,
      undefined,
      response.sentiment
    )

    // Update mood based on sentiment
    if (response.sentiment) {
      currentMood.value = response.sentiment as any
    }

    // Increment user message count
    userMessageCount.value++

    // Trigger analyst_agent every 3 user messages
    if (userMessageCount.value % 3 === 0 && !userState.isAwakened) {
      triggerAnalystAgent()
    }

    scrollToBottom()
  } catch (error) {
    console.error('发送消息失败:', error)
    // Remove thinking indicator
    messages.value.pop()
    // Show error message
    const errorMessage: Message = {
      role: 'assistant',
      content: '抱歉，我暂时无法回复。请稍后再试。',
      type: 'text'
    }
    messages.value.push(errorMessage)
    scrollToBottom()
  }
}

const handleVoiceInput = () => {
  // Voice input will be implemented in Phase 4
  uni.showToast({
    title: '语音功能将在后续版本中开放',
    icon: 'none'
  })
}

const scrollToBottom = () => {
  // Scroll to bottom after a short delay
  setTimeout(() => {
    scrollTop.value = 99999
  }, 100)
}

const loadMoreMessages = () => {
  // Load more messages if needed
  console.log('Load more messages')
}

/**
 * Handle awakening modal close
 */
const handleAwakeningClose = async () => {
  showAwakeningModal.value = false
  // Mark that user has seen the awakening
  // Note: This would require a cloud function or direct DB access
  // For now, we'll just close the modal
  console.log('Awakening modal closed')
}

/**
 * 触发分析师代理（异步，不阻塞 UI）
 */
const triggerAnalystAgent = async () => {
  try {
    const result = await callCloudFunction<{
      success: boolean
      resonance_score: number
      tags: string[]
      awakened?: boolean
    }>('analyst_agent', {
      user_openid: userState.openid
    })

    if (result.success) {
      // Update resonance score
      userState.resonanceScore = result.resonance_score

      // Check if awakened
      if (result.awakened) {
        userState.isAwakened = true
        // Get assigned avatar ID from user data
        const user = await getUser(userState.openid)
        if (user && user.assigned_avatar_id) {
          assignedAvatarId.value = user.assigned_avatar_id
          showAwakeningModal.value = true
        }
      }
    }
  } catch (error) {
    console.error('触发分析师代理失败:', error)
  }
}
</script>

<style lang="scss" scoped>
@import '@/styles/variables.scss';

.chat-page {
  width: 100%;
  height: 100vh;
  display: flex;
  flex-direction: column;
  position: relative;
  background-color: $warm-beige;
  overflow: hidden;
}

.chat-messages {
  flex: 1;
  padding-top: $spacing-lg;
  padding-bottom: 120px; // Space for input bar
}

.messages-container {
  padding: $spacing-md 0;
}
</style>
