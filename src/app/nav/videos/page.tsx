import Nav from "@/components/nav"
import Footer from "@/components/footer"

export default function VideosPage() {
    return (
        <div className="flex flex-col min-h-screen">
            <Nav />

            <div className="p-8 flex-1">
                <h1 className="text-2xl font-bold mb-4">Videos Page</h1>
                <p>This is the Videos page content.</p>
            </div>

            <Footer />
        </div>
    )
}