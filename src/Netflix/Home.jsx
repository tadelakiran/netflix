import React from 'react'
import './Home.css'
import { HiOutlineLanguage } from "react-icons/hi2";
function Home() {
    return (
        <>
            <div id='nav_bar'>
                <div id='inner_nav'>
                    <div className='title'></div>
                    <div className='options'>
                        <div className='language'>
                            <select name="" id="">
                                <option value=""> English </option>
                                <option value="">Hindi</option>
                            </select>
                        </div>
                        <div className='sign'>Sign In</div>

                    </div>
                </div>
            </div>
            <div className='Hero'>
                <div className='hero1'>
                    <p id='movies'>Unlimited movies, TV shows and more</p>
                    <p id='small_movies'>Watch anywhere. Cancel anytime </p>
                    <p id='enter_mails'>Ready to watch? Enter your email to create or restart your membership.</p>
                </div>
            </div>
        </>
    )
}

export default Home;
