
import ToasterProvider from "@/providers/ToastProvider"
import AllergenModal from "@/app/modal/AllergenModal"
import AllergenModalEdit from "@/app/modal/AllergenModalEdit";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div>
      <ToasterProvider />
      <AllergenModal/>
        <AllergenModalEdit/>
      {children}
    </div>
  )
}
