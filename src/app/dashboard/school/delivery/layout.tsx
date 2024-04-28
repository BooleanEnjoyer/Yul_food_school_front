
import ToasterProvider from "@/providers/ToastProvider"
import StudentModal from "@/app/modal/StudentModal"
import OrderModal from "@/app/modal/OrderModal";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div>
      <ToasterProvider />
      <OrderModal/>
      {children}
    </div>
  )
}
