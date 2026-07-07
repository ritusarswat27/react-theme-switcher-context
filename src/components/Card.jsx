import React from 'react'
import profile from '../assets/profile.jpg'
import github from '../assets/github.png'
import linkedin from '../assets/LinkedIn.wine.svg'

export default function Card() {
    return (
        <div className="w-full bg-white border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700">
            <a href="/">
                <img className="p-8 rounded-full h-60 w-60 object-cover mx-auto" src={profile} alt="product_image1" />
            </a>
            <div className="px-5 pb-5">
                <a href="/">
                    <div className="text-xl font-semibold tracking-tight text-gray-900 dark:text-white">
                        <h5>Ritu Sarswat</h5>
                        <h5>Frontend Developer</h5>
                        <h5>Skills - React , JavaScript , C , C++ , Java</h5>
                    </div>
                </a>
                <div className="flex items-center mt-2.5 mb-5">
                    <span className="bg-blue-100 text-blue-800 text-xl font-semibold mr-2 px-2.5 py-0.5 rounded dark:bg-blue-200 dark:text-blue-800">
                        Connect:
                    </span>
                </div>
                <div className="flex items-center justify-between">
                    <span className="text-3xl font-bold text-gray-900 dark:text-white">
                        <a
                            href="https://www.linkedin.com/in/ritu-sarswat-78a69b2b1/"
                            target="_blank"
                            rel="noopener noreferrer">
                        <img src={linkedin} alt="linkedin" className="w-8 h-8 inline-block mr-2" />
                        </a>

                        <a
                            href="https://github.com/ritusarswat27"
                            target="_blank"
                            rel="noopener noreferrer">
                        <img src={github} alt="github" className="w-8 h-8 inline-block mr-2" />
                        </a>
                    </span>
                    <a
                        href="/resume.pdf"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
                    >
                        View CV
                    </a>
                </div>
            </div>
        </div>
    );
}
