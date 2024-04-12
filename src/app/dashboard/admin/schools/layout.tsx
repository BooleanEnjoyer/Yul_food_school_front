
import ToasterProvider from "@/providers/ToastProvider"
import SchoolModalEdit from "@/app/modal/SchoolModalEdit";
import SchoolModal from "@/app/modal/SchoolModal";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div>
      <ToasterProvider />
      <SchoolModal/>
        <SchoolModalEdit/>
      {children}
    </div>
  )
}
