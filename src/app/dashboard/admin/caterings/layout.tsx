
import ToasterProvider from "@/providers/ToastProvider"
import CateringModal from "@/app/modal/CateringModal"
import CateringModalEdit from "@/app/modal/CateringModalEdit";
import ConfigModal from "@/app/modal/ConfigModal";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div>
      <ToasterProvider />
      <ConfigModal/>
      <CateringModal/>
        <CateringModalEdit/>
      {children}
    </div>
  )
}
