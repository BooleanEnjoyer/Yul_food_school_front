
import ToasterProvider from "@/providers/ToastProvider"
import StudentModal from "@/app/modal/StudentModal"
import StudentModalEdit from "@/app/modal/StudentModalEdit";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div>
      <ToasterProvider />
      <StudentModal
        ></StudentModal>
        <StudentModalEdit/>
      {children}
    </div>
  )
}
