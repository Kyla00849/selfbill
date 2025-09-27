'use server'

import { addToNotionDatabase } from '@/lib/notion'

export async function submitContactForm(formData: FormData) {
  const name = formData.get('name') as string
  const email = formData.get('email') as string

  // 입력값 검증
  if (!name || !email) {
    return { success: false, error: '이름과 이메일을 모두 입력해주세요.' }
  }

  if (!email.includes('@')) {
    return { success: false, error: '올바른 이메일 형식을 입력해주세요.' }
  }

  // Notion 데이터베이스에 저장
  const result = await addToNotionDatabase(name, email)
  
  if (result.success) {
    return { success: true, message: '무료 체험 신청이 완료되었습니다!' }
  } else {
    return { success: false, error: result.error || '오류가 발생했습니다.' }
  }
}