import Image from "next/image";
import LogoWhite from "@/assets/web-assets/Logo-White.png";
import LogoBlack from "@/assets/web-assets/Logo-Black.png";

interface LogoProps {
    width?: number;
    height?: number;
}

export default function Logo({
    width = 60,
    height = 60,
}: LogoProps) {
    return (
        <div className="relative" style={{ width, height }}>
            {/* Show Black Logo in Light Mode (default) */}
            <Image
                src={LogoWhite}
                alt="Jobistan Logo"
                width={width}
                height={height}
                className="dark:hidden absolute top-0 left-0"
            />
            {/* Show White Logo in Dark Mode */}
            <Image
                src={LogoBlack}
                alt="Jobistan Logo"
                width={width}
                height={height}
                className="hidden dark:block absolute top-0 left-0"
            />
        </div>
    );
}