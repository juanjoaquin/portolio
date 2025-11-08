import { ArrowDown } from "lucide-react";
import github from '../public/github.svg'
import linkedin from '../public/linkedin.svg'

import Image from "next/image";
import MotionCard from "./MotionCard";

export default function Hero() {
    return (
        <div className="space-y-6 w-full custom-container">
            <h2 className="text-5xl text-white font-semibold">Desarrollador Frontend</h2>
            <p className="text-gray-300 max-w-md font-medium">I work with React Ecosystem, and write to teach people how to rebuild and redefine fundamental concepts through mental models.</p>

            <div className="flex gap-2 items-center">
                <div className="px-6 py-3 border border-gray-100/40 rounded-lg hover:bg-gray-50/10 cursor-pointer">
                    <div className="flex items-center gap-2">
                        <p className="text-gray-200">Ver más</p>
                        <div className="p-1 border border-gray-50/10 inline-flex rounded-lg bg-gray-50/10">
                            <ArrowDown className="text-gray-100" size={14} />
                        </div>
                    </div>
                </div>

                <div className="px-6 py-3 border border-gray-100/40 rounded-lg hover:bg-gray-50/10 cursor-pointer">
                    <p className="text-gray-200">Sobre mi</p>
                </div>
            </div>

            <div className="flex items-center gap-4">
                <Image
                    src={github}
                    alt="Logo"
                    className="w-6 cursor-pointer hover:bg-gray-50/10 rounded-sm"
                />

                <Image
                    src={linkedin}
                    alt="Logo"
                    className="w-6 cursor-pointer hover:bg-gray-50/10 rounded-sm "
                />
            </div>

            <MotionCard />

      
        </div>
    )
}
