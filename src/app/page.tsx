import { Facebook, Instagram } from "lucide-react";
import logo from "@/assets/logo.png";
import heroBg from "@/assets/hero-bg.jpg";
import CountdownTimer from "@/components/CountdownTimer";
import Image from "next/image";

const Index = () => {
    return (
        <div className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden">
            {/* Background */}
            <div
                className="absolute inset-0 bg-cover bg-center"
                style={{ backgroundImage: `url(${heroBg.src})` }}
            />
            <div className="absolute inset-0 bg-background/80 backdrop-blur-sm" />

            {/* Content */}
            <main className="relative z-10 flex flex-col items-center gap-8 px-4 py-12 max-w-2xl mx-auto text-center">
                <Image src={logo} alt="Universal Kids Baby Products" className="w-36 h-36 sm:w-48 sm:h-48 rounded-full shadow-xl" />

                <div className="space-y-3">
                    <h1 className="text-3xl sm:text-5xl font-bold text-foreground font-serif tracking-tight">
                        Something Amazing is Coming!
                    </h1>
                    <p className="text-base sm:text-lg text-muted-foreground max-w-md mx-auto">
                        Wholesale toy importer — Ride-on cars, jeeps & bikes available at all leading toy stores in Sri Lanka.
                    </p>
                </div>

                <CountdownTimer />

                <div className="flex gap-4 items-center">
                    <a href="https://www.facebook.com/profile.php?id=61587372883628" target="_blank" rel="noopener noreferrer" className="p-3 rounded-full bg-card border border-border hover:bg-primary hover:text-primary-foreground transition-colors">
                        <Facebook className="h-5 w-5" />
                    </a>
                    <a href="https://www.instagram.com/universal.kidslk/" target="_blank" rel="noopener noreferrer" className="p-3 rounded-full bg-card border border-border hover:bg-primary hover:text-primary-foreground transition-colors">
                        <Instagram className="h-5 w-5" />
                    </a>
                </div>

                <p className="text-sm text-muted-foreground">
                    © {new Date().getFullYear()} Universal Kids Baby Products. All rights reserved.
                </p>
            </main>
        </div>
    );
};

export default Index;
