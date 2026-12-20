import React, { useContext } from 'react'
import Card from '../components/Card'
import { NoteContext } from '../context/NoteContext';
import { AuthContext } from '../context/AuthContext';
import { Link } from 'react-router';

const Home = () => {

    const { notes } = useContext(NoteContext);
    const { loading, user } = useContext(AuthContext);


    if (loading) return <p>Loading...</p>


    return (
        <div className=' mx-auto w-3/4'>
            <div className='mt-40 flex flex-wrap justify-center gap-6'>

                
                {
                    user && (
                        notes.length === 0 ? (
                            <p>No notes to display</p>
                        ) : (
                            notes?.map((note) => (
                                <Card key={note._id} note={note} />
                            ))
                        )
                    )
                }



            </div>


            {
                !user &&
                <section className="text-gray-600 body-font">
                    <div className="container mx-auto flex px-5 pb-24 py-10 md:flex-row flex-col items-center">
                        <div className="lg:max-w-lg lg:w-full md:w-1/2 w-5/6 mb-10 md:mb-0">
                            <img className="object-cover object-center rounded" alt="hero" src={"/hero.png"} />
                        </div>
                        <div className="lg:grow md:w-1/2 lg:pl-24 md:pl-16 flex flex-col md:items-start md:text-left items-center text-center">
                            <h1 className="title-font sm:text-4xl text-3xl mb-4 font-medium text-primary">Your thoughts, beautifully organized.
                                <br className="hidden lg:inline-block "/>
                            </h1>
                            <p className="mb-8 leading-relaxed text-white">Capture your ideas, organize your thoughts, and keep track of what matters. A simple, distraction-free space to write, manage, and revisit your notes whenever inspiration strikes.</p>
                            <div className="flex justify-center">
                                <Link to={"/signup"}><button className="btn btn-primary">Get Started</button></Link>
                            </div>
                        </div>
                    </div>
                </section>
            }
            
        </div>

    )
}

export default Home
