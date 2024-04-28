import SchoolDataChangeModel from "@/app/modal/SchoolDataChangeModel"
import ToasterProvider from "@/providers/ToastProvider"


export default function RootLayout({
                                       children,
                                   }: {
    children: React.ReactNode
}) {

    return (
        <div>
            <ToasterProvider/>
            <SchoolDataChangeModel
                name="Green Valley High School"
                phone="2183109-91"
                address="Wróblewskiego 25, 51-627 Wrocław"
                nip="63712681"></SchoolDataChangeModel>
            {children}
        </div>
    )
}
