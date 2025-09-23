import { FaFacebook, FaInstagram, FaTwitch, FaYoutube } from "react-icons/fa";
import { FaX, FaXTwitter } from "react-icons/fa6";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <section className="bg-blue-950">
      <div className="max-w-[1240px] mx-auto py-16 px-3 text-white grid gap-5 md:grid-cols-3 md:gap-10">
        <div className="grid gap-5">
          <Link to="/" className="uppercase text-2xl">
            <span className="text-yellow-500">My</span>Store
          </Link>
          <p>
            Lorem ipsum dolor sit amet consectetur, adipisicing elit. Ab est
            facilis quisquam adipisci quidem nobis nisi fugiat, cupiditate
            explicabo error.
          </p>
          <div className="flex gap-4">
            <FaFacebook className="text-2xl border p-1 rounded"/>
            <FaInstagram className="text-2xl border p-1 rounded"/>
            <FaXTwitter className="text-2xl border p-1 rounded"/>
            <FaYoutube className="text-2xl border p-1 rounded"/>
          </div>
        </div>
        <div className="grid gap-5">
            <h2 className="text-2xl"><span className="text-yellow-500">Important</span> Links</h2>
            <ul>
                <li>Home</li>
                <li>Service</li>
                <li>Privacy</li>
                <li>Contact</li>
            </ul>
        </div>
        <div>
            <form className="grid gap-5">
                <h2 className="text-2xl"><span className="text-yellow-500">News</span>Letter</h2>
                <input type="text" name="newLetter" placeholder="enter email id" className="border rounded p-2 w-full"/>
            </form>
        </div>
      </div>
      <p className="text-center bg-yellow-100 py-1">
        &copy; {new Date().getFullYear()} Design By Yuireising
      </p>
    </section>
  );
}
