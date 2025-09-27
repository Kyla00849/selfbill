'use client'

import { submitContactForm } from '@/lib/actions'
import { useState } from 'react'
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Building2, Users, Calculator, Bell, Shield, TrendingUp, CheckCircle, Star, Mail, User, Send } from "lucide-react"

export default function HomePage() {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [message, setMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null)

    // 폼 제출 함수
    async function handleSubmit(formData: FormData) {
      setIsSubmitting(true)
      setMessage(null)
  
      const name = formData.get('name') as string
      const email = formData.get('email') as string
  
      // 입력값 검증
      if (!name || !email) {
        setMessage({ type: 'error', text: '이름과 이메일을 모두 입력해주세요.' })
        setIsSubmitting(false)
        return
      }
  
      if (!email.includes('@')) {
        setMessage({ type: 'error', text: '올바른 이메일 형식을 입력해주세요.' })
        setIsSubmitting(false)
        return
      }
  
      // 실제 Notion API 호출
      try {
        const result = await submitContactForm(formData)
        
        if (result.success) {
          setMessage({ type: 'success', text: result.message || '무료 체험 신청이 완료되었습니다!' })
          // 성공 시 2초 후 모달 닫기
          setTimeout(() => {
            setIsModalOpen(false)
            setMessage(null)
            const form = document.getElementById('contact-form') as HTMLFormElement
            form?.reset()
          }, 2000)
        } else {
          setMessage({ type: 'error', text: result.error || '오류가 발생했습니다.' })
        }
      } catch (error) {
        setMessage({ type: 'error', text: '예상치 못한 오류가 발생했습니다.' })
      } finally {
        setIsSubmitting(false)
      }
    }
    
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Building2 className="h-8 w-8 text-primary" />
            <span className="text-2xl font-bold text-primary">셀프빌</span>
            <span className="text-sm text-muted-foreground font-medium">SelfBill</span>
          </div>
          <nav className="hidden md:flex items-center space-x-8">
            <a href="#features" className="text-muted-foreground hover:text-foreground transition-colors">
              기능
            </a>
            <a href="#pricing" className="text-muted-foreground hover:text-foreground transition-colors">
              요금제
            </a>
            <a href="#testimonials" className="text-muted-foreground hover:text-foreground transition-colors">
              후기
            </a>
          </nav>
          <Button
            className="bg-primary hover:bg-primary/90"
            onClick={() => setIsModalOpen(true)}
          >
            무료 체험 시작
          </Button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto text-center max-w-4xl">
          <Badge className="mb-6 bg-green-100 text-green-800 border-green-200">
            <TrendingUp className="w-4 h-4 mr-2" />
            투명하고 편리한 관리비 솔루션
          </Badge>
          <h1 className="text-5xl md:text-6xl font-bold text-balance mb-6">
            공동주택 관리비를
            <span className="text-primary block">스마트하게 관리하세요</span>
          </h1>
          <p className="text-xl text-muted-foreground text-pretty mb-8 max-w-2xl mx-auto">
            대표자와 거주자 모두가 투명하게 확인할 수 있는 관리비 정산 시스템으로 시간을 절약하고 신뢰를 구축하세요.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg"
              className="bg-primary hover:bg-primary/90 text-lg px-8"
              onClick={() => setIsModalOpen(true)}
              >
              지금 무료로 시작하기
            </Button>
            <Button size="lg"
            variant="outline"
            className="text-lg px-8 bg-transparent"
            onClick={() => setIsModalOpen(true)}
            >
              샘플 보기
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-4 bg-muted/30">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">모든 기능을 한 곳에서</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              대표자와 거주자를 위한 완벽한 관리비 관리 솔루션
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 mb-16">
            {/* Representative Features */}
            <Card className="border-primary/20">
              <CardHeader>
                <div className="flex items-center space-x-3 mb-4">
                  <Shield className="h-8 w-8 text-primary" />
                  <CardTitle className="text-2xl">대표자 전용 기능</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-start space-x-3">
                  <CheckCircle className="h-5 w-5 text-accent mt-0.5" />
                  <div>
                    <h4 className="font-semibold">공동주택 정보 등록</h4>
                    <p className="text-muted-foreground text-sm">주소, 세대 수, 대표 통장 정보 관리</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <CheckCircle className="h-5 w-5 text-accent mt-0.5" />
                  <div>
                    <h4 className="font-semibold">관리비 항목 설정</h4>
                    <p className="text-muted-foreground text-sm">세부 항목별 월별 금액 입력 및 고지서 업로드</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <CheckCircle className="h-5 w-5 text-accent mt-0.5" />
                  <div>
                    <h4 className="font-semibold">자동 분담금 계산</h4>
                    <p className="text-muted-foreground text-sm">세대별 비율 설정으로 정확한 분담금 산출</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <CheckCircle className="h-5 w-5 text-accent mt-0.5" />
                  <div>
                    <h4 className="font-semibold">납부 현황 관리</h4>
                    <p className="text-muted-foreground text-sm">실시간 입금 확인 및 알림 발송</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Resident Features */}
            <Card className="border-secondary/20">
              <CardHeader>
                <div className="flex items-center space-x-3 mb-4">
                  <Users className="h-8 w-8 text-secondary" />
                  <CardTitle className="text-2xl">거주자 기능</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-start space-x-3">
                  <CheckCircle className="h-5 w-5 text-accent mt-0.5" />
                  <div>
                    <h4 className="font-semibold">세대 정보 등록</h4>
                    <p className="text-muted-foreground text-sm">호수, 이름, 연락처 간편 등록</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <CheckCircle className="h-5 w-5 text-accent mt-0.5" />
                  <div>
                    <h4 className="font-semibold">관리비 내역 조회</h4>
                    <p className="text-muted-foreground text-sm">월별 관리비 세부 항목 투명 공개</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <CheckCircle className="h-5 w-5 text-accent mt-0.5" />
                  <div>
                    <h4 className="font-semibold">납부 현황 확인</h4>
                    <p className="text-muted-foreground text-sm">본인 납부 상태 실시간 확인</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <CheckCircle className="h-5 w-5 text-accent mt-0.5" />
                  <div>
                    <h4 className="font-semibold">투명한 공유</h4>
                    <p className="text-muted-foreground text-sm">다른 세대 납부 여부 열람 가능</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Key Benefits */}
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Calculator className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2">자동화된 정산</h3>
              <p className="text-muted-foreground">복잡한 계산 없이 자동으로 세대별 분담금을 산출합니다</p>
            </div>
            <div className="text-center">
              <div className="bg-secondary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="h-8 w-8 text-secondary" />
              </div>
              <h3 className="text-xl font-semibold mb-2">투명성 확보</h3>
              <p className="text-muted-foreground">모든 세대가 관리비 내역을 투명하게 확인할 수 있습니다</p>
            </div>
            <div className="text-center">
              <div className="bg-accent/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Bell className="h-8 w-8 text-accent" />
              </div>
              <h3 className="text-xl font-semibold mb-2">스마트 알림</h3>
              <p className="text-muted-foreground">납부 기한과 현황을 자동으로 알려드립니다</p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">합리적인 요금제</h2>
            <p className="text-xl text-muted-foreground">규모에 맞는 플랜을 선택하세요</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {/* Basic Plan */}
            <Card className="relative">
              <CardHeader>
                <CardTitle className="text-2xl">기본형</CardTitle>
                <CardDescription>소규모 공동주택에 적합</CardDescription>
                <div className="text-3xl font-bold">월 9,900원</div>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center space-x-2">
                  <CheckCircle className="h-4 w-4 text-accent" />
                  <span className="text-sm">최대 10세대까지</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="h-4 w-4 text-accent" />
                  <span className="text-sm">기본 기능 제공</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="h-4 w-4 text-accent" />
                  <span className="text-sm">관리비 내역 투명 공개</span>
                </div>
                <Button className="w-full mt-6 bg-transparent" variant="outline">
                  시작하기
                </Button>
              </CardContent>
            </Card>

            {/* Premium Plan */}
            <Card className="relative border-primary shadow-lg">
              <Badge className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-primary">추천</Badge>
              <CardHeader>
                <CardTitle className="text-2xl">프리미엄형</CardTitle>
                <CardDescription>세대 수 제한없는 완벽한 솔루션</CardDescription>
                <div className="text-3xl font-bold">월 19,800원</div>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center space-x-2">
                  <CheckCircle className="h-4 w-4 text-accent" />
                  <span className="text-sm">세대 수 제한 없음</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="h-4 w-4 text-accent" />
                  <span className="text-sm">알림 자동화</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="h-4 w-4 text-accent" />
                  <span className="text-sm">고지서 이미지 저장 무제한</span>
                </div>
                <Button className="w-full mt-6 bg-primary hover:bg-primary/90">시작하기</Button>
              </CardContent>
            </Card>

            {/* Community Plan */}
            <Card className="relative">
              <CardHeader>
                <CardTitle className="text-2xl">커뮤니티형</CardTitle>
                <CardDescription>관리자 복수 운영 및 커뮤니티 기능</CardDescription>
                <div className="text-3xl font-bold">월 29,700원</div>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center space-x-2">
                  <CheckCircle className="h-4 w-4 text-accent" />
                  <span className="text-sm">관리자 2인 이상</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="h-4 w-4 text-accent" />
                  <span className="text-sm">커뮤니티 공지 기능</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="h-4 w-4 text-accent" />
                  <span className="text-sm">모든 프리미엄 기능</span>
                </div>
                <Button className="w-full mt-6 bg-transparent" variant="outline">
                  시작하기
                </Button>
              </CardContent>
            </Card>
          </div>

          <div className="text-center mt-12">
            <p className="text-muted-foreground">모든 플랜에서 첫 달 무료 체험 제공</p>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-20 px-4 bg-muted/30">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">사용자 후기</h2>
            <p className="text-xl text-muted-foreground">실제 사용자들의 생생한 경험담</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center space-x-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-muted-foreground mb-4">
                  "관리비 정산이 이렇게 쉬울 줄 몰랐어요. 거주자들도 투명하게 확인할 수 있어서 분쟁이 없어졌습니다."
                </p>
                <div className="flex items-center space-x-3">
                  <div>
                    <p className="font-semibold">김OO</p>
                    <p className="text-sm text-muted-foreground">빌라 대표 (15세대)</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center space-x-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-muted-foreground mb-4">
                  "언제 얼마를 내야 하는지 명확하게 알 수 있어서 좋아요. 알림 기능도 정말 편리합니다."
                </p>
                <div className="flex items-center space-x-3">
                  <div>
                    <p className="font-semibold">이OO</p>
                    <p className="text-sm text-muted-foreground">다세대주택 거주자</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center space-x-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-muted-foreground mb-4">
                  "시간 절약이 정말 크네요. 이제 관리비 정산 때문에 스트레스받지 않아요."
                </p>
                <div className="flex items-center space-x-3">
                  <div>
                    <p className="font-semibold">박OO</p>
                    <p className="text-sm text-muted-foreground">원룸형 공동주택 대표</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-primary text-primary-foreground">
        <div className="container mx-auto text-center">
          <h2 className="text-4xl font-bold mb-4">지금 바로 시작하세요</h2>
          <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
            투명하고 편리한 공동주택 관리비 솔루션으로 시간을 절약하고 신뢰를 구축하세요
          </p>
          <Button 
            size="lg"
            className="bg-white text-primary hover:bg-white/90 text-lg px-8"
            onClick={() => setIsModalOpen(true)}
            >
            무료 체험 시작하기
          </Button>
          <p className="text-sm mt-4 opacity-75">신용카드 등록 없이 바로 시작 가능</p>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 border-t border-border">
        <div className="container mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center space-x-2 mb-4 md:mb-0">
              <Building2 className="h-6 w-6 text-primary" />
              <span className="text-xl font-bold text-primary">셀프빌</span>
              <span className="text-sm text-muted-foreground">SelfBill</span>
            </div>
            <div className="flex space-x-6 text-sm text-muted-foreground">
              <a href="#" className="hover:text-foreground transition-colors">
                이용약관
              </a>
              <a href="#" className="hover:text-foreground transition-colors">
                개인정보처리방침
              </a>
              <a href="#" className="hover:text-foreground transition-colors">
                고객지원
              </a>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t border-border text-center text-sm text-muted-foreground">
            <p>&copy; 2025 셀프빌(SelfBill). All rights reserved.</p>
          </div>
        </div>
      </footer>
      {/* Contact Modal */}
      <Dialog open={isModalOpen} onOpenChange={() => setIsModalOpen(false)}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold text-center">무료 체험 신청</DialogTitle>
            <DialogDescription className="text-center">
              셀프빌 서비스를 무료로 체험해보세요
            </DialogDescription>
          </DialogHeader>
          
          <form id="contact-form" action={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name" className="flex items-center gap-2">
                <User className="h-4 w-4" />
                이름
              </Label>
              <Input
                id="name"
                name="name"
                type="text"
                placeholder="홍길동"
                required
                disabled={isSubmitting}
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="email" className="flex items-center gap-2">
                <Mail className="h-4 w-4" />
                이메일
              </Label>
              <Input
                id="email"
                name="email"
                type="email"
                placeholder="example@email.com"
                required
                disabled={isSubmitting}
              />
            </div>

            {message && (
              <div className={`p-3 rounded-md text-sm ${
                message.type === 'success' 
                  ? 'bg-green-50 text-green-800 border border-green-200' 
                  : 'bg-red-50 text-red-800 border border-red-200'
              }`}>
                {message.text}
              </div>
            )}

            <div className="flex gap-2">
              <Button 
                type="button"
                variant="outline" 
                className="flex-1" 
                onClick={() => setIsModalOpen(false)}
                disabled={isSubmitting}
              >
                취소
              </Button>
              <Button 
                type="submit" 
                className="flex-1" 
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                    전송 중...
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4 mr-2" />
                    신청하기
                  </>
                )}
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  )
}