export default function Footer() {
    return (
        <footer className="w-full bg-gray-800 text-white py-2">
            <div className="container mx-auto text-center">
                <p className="text-sm">
                    {new Date().getFullYear()}
                </p>
                <p className="text-sm">
                    Realizada por {"Mario Bravo"}
                </p>
            </div>
        </footer>
    );
}
