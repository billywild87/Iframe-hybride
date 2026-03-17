import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Users from "./features/user/views/UsersView";
import AddUser from "./features/user/views/AddUser";
import UsersFilters from "./features/user/views/UsersFilters";
import UserDetails from "./features/user/views/UserDetails";
import UserChipView from "./features/user/views/UserChipView";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/users" element={<Users />} />
      <Route path="/users/add" element={<AddUser />} />
      <Route path="/users/filters" element={<UsersFilters />} />
      <Route path="/users/:id" element={<UserDetails />} />
      <Route path="/me/chip" element={<UserChipView />} />
    </Routes>
  );
}
