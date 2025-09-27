import { Client } from '@notionhq/client'

const notion = new Client({
  auth: process.env.NOTION_API_KEY,
})

export async function addToNotionDatabase(name: string, email: string) {
  try {
    // 환경변수 확인
    console.log('=== Notion API 디버깅 시작 ===')
    console.log('API Key 존재:', !!process.env.NOTION_API_KEY)
    console.log('Database ID 존재:', !!process.env.NOTION_DATABASE_ID)
    console.log('Database ID 값:', process.env.NOTION_DATABASE_ID)
    console.log('입력 데이터:', { name, email })

    const response = await notion.pages.create({
      parent: {
        database_id: process.env.NOTION_DATABASE_ID!,
      },
      properties: {
        이름: {
          title: [
            {
              text: {
                content: name,
              },
            },
          ],
        },
        이메일: {
          email: email,
        },
      },
    })

    console.log('=== Notion API 성공 ===')
    console.log('생성된 페이지 ID:', response.id)
    return { success: true, pageId: response.id }
  } catch (error: any) {
    console.log('=== Notion API 오류 발생 ===')
    console.error('오류 타입:', typeof error)
    console.error('오류 객체:', error)
    console.error('오류 코드:', error.code)
    console.error('오류 메시지:', error.message)
    console.error('오류 상태:', error.status)
    console.error('전체 오류:', JSON.stringify(error, null, 2))
    
    return { success: false, error: `오류 상세: ${error.message || '알 수 없는 오류'}` }
  }
}