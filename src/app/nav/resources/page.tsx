import Footer from "@/components/footer"
import Nav from "@/components/nav"

export default function ResourcesPage() {
    return (
            <div className="flex flex-col min-h-screen">
                <Nav />

                <div className="p-8 flex-1">
                    <ul>
                        <li>Resource 1</li>
                        <li>Resource 2</li>
                        <li>Resource 3</li>
                    </ul>
                </div>

                <Footer />
            </div>
    )
}