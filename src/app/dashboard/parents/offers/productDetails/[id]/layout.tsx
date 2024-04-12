import ParentDataChangeModal from '@/app/modal/ParentDataChangeModal';
import OrderModal from '@/app/modal/OrderModal';
import ToasterProvider from "@/providers/ToastProvider";
export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div>
      <ToasterProvider />
      <OrderModal/>
      <ParentDataChangeModal/>
      {children}
    </div>
  )
}
