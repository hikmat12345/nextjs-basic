
export default function RootLayout({
    children,
}: any) {
    return (
        <div>
            header
            {children}
            footer
        </div>
    );
}
