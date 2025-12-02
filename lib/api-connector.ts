// API Connector 클라이언트
// api-connector의 API를 호출하는 헬퍼 함수들

const API_BASE_URL = process.env.NEXT_PUBLIC_API_CONNECTOR_URL || 'https://api-connector-one.vercel.app'

interface ApiResponse<T = any> {
  success: boolean
  data?: T
  error?: string
}

// 인증된 fetch 래퍼
async function apiFetch<T = any>(
  endpoint: string, 
  options: RequestInit = {}
): Promise<ApiResponse<T>> {
  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      credentials: 'include', // 쿠키 포함
    })

    const data = await response.json()
    return data
  } catch (error: any) {
    return {
      success: false,
      error: error.message || 'API 요청 실패',
    }
  }
}

// 플랫폼별 API 호출 예시
export const apiConnector = {
  // 비디오 생성 (Veo, Sora, Kling 등)
  generateVideo: async (params: {
    action: string
    prompt: string
    model?: string
    [key: string]: any
  }) => {
    return apiFetch('/api/platforms/veo', {
      method: 'POST',
      body: JSON.stringify(params),
    })
  },

  // 이미지 생성 (Nanobanana, Seedream 등)
  generateImage: async (params: {
    action: string
    prompt: string
    model?: string
    [key: string]: any
  }) => {
    return apiFetch('/api/platforms/nanobanana', {
      method: 'POST',
      body: JSON.stringify(params),
    })
  },

  // Task 상태 조회
  getTaskStatus: async (taskId: string) => {
    return apiFetch(`/api/task-status?taskId=${taskId}`)
  },

  // 내 생성물 조회
  getMyGenerations: async (limit = 50) => {
    return apiFetch(`/api/my-generations?limit=${limit}`)
  },

  // 커뮤니티 조회
  getCommunity: async (limit = 50) => {
    return apiFetch(`/api/community?limit=${limit}`)
  },

  // 크레딧 잔액 조회
  getCredits: async () => {
    return apiFetch('/api/credits')
  },

  // 이미지 업로드
  uploadImage: async (file: File) => {
    const formData = new FormData()
    formData.append('file', file)

    try {
      const response = await fetch(`${API_BASE_URL}/api/upload-image`, {
        method: 'POST',
        body: formData,
        credentials: 'include',
      })
      return await response.json()
    } catch (error: any) {
      return {
        success: false,
        error: error.message,
      }
    }
  },
}

export default apiConnector
