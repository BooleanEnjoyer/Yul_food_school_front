import ToasterProvider from "@/providers/ToastProvider"

export default function RootLayout({
                                       children,
                                   }: {
    children: React.ReactNode
}) {
    return (
        <div>
            <ToasterProvider/>
            {children}
        </div>
    )
}
