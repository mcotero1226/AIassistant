import {  Route, Routes } from "react-router-dom";
import { Attendeelist } from "../pages/attendee-list";

const Router = () => {
    return (
        <Routes>
            <Route path="/" element={<Attendeelist />} />
        </Routes>
    )
}
export { Router }
