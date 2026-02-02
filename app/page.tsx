import { redirect } from 'next/navigation'

export default function Home() {
  // 데모용으로 첫 번째 workflow로 리다이렉트
  redirect('/studio/wf-001')
}
