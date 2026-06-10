import { Mail, Phone, Clock } from 'lucide-react'
import { Separator } from '@/components/ui/separator'
import { ContactForm } from './contact-form'

export default function ContactPage() {
  return (
    <div className="container max-w-6xl py-12">
      <div className="text-center mb-12">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">
          ติดต่อเรา
        </h1>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          หากคุณมีข้อสงสัยหรือต้องการสอบถามข้อมูลเพิ่มเติม สามารถติดต่อเราได้ผ่านทางช่องทางด้านล่างนี้
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-[1fr_1.6fr] gap-8 md:gap-12">
        <div className="flex flex-col gap-6">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-primary/10 rounded-full">
                <Mail className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-sm font-medium">อีเมล</p>
                <p className="text-sm text-muted-foreground">contact@example.com</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="p-2 bg-primary/10 rounded-full">
                <Phone className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-sm font-medium">เบอร์โทรศัพท์</p>
                <p className="text-sm text-muted-foreground">02-123-4567</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="p-2 bg-primary/10 rounded-full">
                <Clock className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-sm font-medium">เวลาทำการ</p>
                <p className="text-sm text-muted-foreground">จันทร์ - ศุกร์ 09:00 - 18:00</p>
              </div>
            </div>
          </div>

          <Separator />

          <div className="text-muted-foreground text-sm leading-relaxed">
            เรายินดีให้คำปรึกษาและตอบคำถามทุกข้อสงสัยของคุณ 
            ทีมงานของเราจะติดต่อกลับโดยเร็วที่สุดผ่านทางอีเมลที่คุณระบุไว้
          </div>
        </div>

        <div className="bg-card p-6 rounded-lg border shadow-sm">
          <ContactForm />
        </div>
      </div>
    </div>
  )
}
