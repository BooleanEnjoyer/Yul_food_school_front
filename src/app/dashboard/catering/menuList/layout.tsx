import ToasterProvider from "@/providers/ToastProvider"
import StudentModal from "@/app/modal/StudentModal"
import StudentModalEdit from "@/app/modal/StudentModalEdit";
import MealModal from "@/app/modal/MealModal";
import MealEditModal from "@/app/modal/MealEditModal";
import MenuModal from "@/app/modal/MenuModal";
import MenuEditModal from "@/app/modal/MenuEditModal";

export default function RootLayout({
                                       children,
                                   }: {
    children: React.ReactNode
}) {
    return (
        <div className="ms-3 ms-md-5 mt-5 me-3">
            <ToasterProvider/>
            <MenuModal/>
            <MenuEditModal />
            {children}
        </div>
    )
}
