
import ToasterProvider from "@/providers/ToastProvider"
import IngredientModal from "@/app/modal/IngredientModal"
import IngredientModalEdit from "@/app/modal/IngredientModalEdit";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div>
      <ToasterProvider />
      <IngredientModal/>
        <IngredientModalEdit/>
      {children}
    </div>
  )
}
