import { useState } from 'react';
import Hamburguer from '../Components/Hamburguer/Hamburguer';
import './Menu.css';


export default function Menu() {
    const [toggled,setToggled] = useState(false);
    return (
        <div className='menu'>
            <div className='menu-combo'>
                <Hamburguer isToggled={toggled} onClick={() => setToggled(value => !value)} color='black'
                height={50} width={50}    />
                <p className='menu-combo-text'>Menu</p>
            </div>
            <div className='reservation-combo u-label'>
                <p>Reservar</p>
                <img className='bird-menu' src="../../../public/bird-menu.svg" />
            </div>
            <a className='shop-text'>MUCHACHA</a>
            
        </div>
    );
}


