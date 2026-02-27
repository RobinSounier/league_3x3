import React from 'react';
import {Popup} from "react-leaflet";

const PopUp = ({text}) => {
    return (
        <Popup>
            <div dangerouslySetInnerHTML={{ __html: text }} />
        </Popup>

    );
};

export default PopUp;