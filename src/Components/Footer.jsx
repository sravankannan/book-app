import React from 'react';


function Footer() {
    return (
        <footer className="bg-black text-white">
            <div className="mx-auto w-full  p-4 py-6 lg:py-8">
                <div className="md:flex md:justify-between">
                    <div className="mb-6 md:mb-0">
                        <a href="" className="flex items-center">
                            <img src="https://static.vecteezy.com/system/resources/thumbnails/042/713/031/small/education-book-3d-graphic-illustration-png.png" className="h-7 me-3" alt="FlowBite Logo" />
                            <span className="text-heading self-center text-2xl font-semibold whitespace-nowrap">Book-Store</span>
                        </a>
                    </div>
                    <div className="grid grid-cols-2 gap-8 sm:gap-6 sm:grid-cols-3">
                        <div>
                            <h2 className="mb-6 text-sm font-semibold text-heading uppercase">Pages</h2>
                            <ul className="text-body font-medium">
                                <li className="mb-4">
                                    <a href="/" className="hover:underline">Home</a>
                                </li>
                                <li className='mb-4'>
                                    <a href="/books" className="hover:underline">Book</a>
                                </li>
                                <li>
                                    <a href="/contact" className="hover:underline">Contacts</a>
                                </li>
                            </ul>
                        </div>

                        <div>
                            <h2 className="mb-6 text-sm font-semibold text-heading uppercase">Legal</h2>
                            <ul className="text-body font-medium">
                                <li className="mb-4">
                                    <a href="#" className="hover:underline">Privacy Policy</a>
                                </li>
                                <li>
                                    <a href="#" className="hover:underline">Terms & Conditions</a>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
                <hr className="my-6 border-default sm:mx-auto lg:my-8" />
                <div className="sm:flex sm:items-center sm:justify-between">
                    <span className="text-sm text-body sm:text-center">© 2026 <a href="#" className="hover:underline">Book-Store™</a>. All Rights Reserved.
                    </span>
                </div>
            </div>
        </footer>

    )
}

export default Footer;