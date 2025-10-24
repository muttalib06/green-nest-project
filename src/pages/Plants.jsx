import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useLoaderData } from 'react-router';
import PlantsCard from '../components/PlantsCard';

const Plants = () => {
        const plantsData = useLoaderData();
        console.log(plantsData)
        return (
                <div  className="bg-[#fcf9f3]">
                        <Navbar></Navbar>

                        <div className="max-w-[80%] mx-auto mt-5">
                                <h2 className="text-center text-3xl">All Plants</h2>
                                <div className="grid grid-cols-3 gap-6 mt-5">
                                        {plantsData.map(plant =><PlantsCard key={plant.plantId} plant={plant}></PlantsCard> )}

                                </div>
                        </div>

                        <Footer></Footer>
                        
                </div>
        );
};

export default Plants;