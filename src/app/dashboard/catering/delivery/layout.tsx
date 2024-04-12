import ToasterProvider from "@/providers/ToastProvider"
import MapModal from "@/app/modal/MapModal";
import OrderModal from "@/app/modal/OrderModal";


export default function RootLayout({
                                       children,
                                   }: {
    children: React.ReactNode
}) {
    return (
        <div className="ms-3 ms-md-5 mt-5 me-3">
            <ToasterProvider/>
            <OrderModal/>
            <MapModal/>
            {children}
        </div>
    )
}
