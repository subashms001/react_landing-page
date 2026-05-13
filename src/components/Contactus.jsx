import Title from "./title";
import assets from "../assets/assets";
import toast from "react-hot-toast";

const Contactus = () => {
    const onSubmit = async (event) => {
    event.preventDefault();
    const formData = new FormData(event.target);

    formData.append("access_key", "eb664610-5586-47bd-ae97-fe59f21b12fe");

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData
    });

    const data = await response.json();

    if (data.success) {
      toast.success('Thank you for your submission!')
      event.target.reset();
    } else {
      toast.error(data.message)
      
    }}
    // 

  return (
    <div
      id="contact-us"
      className="flex flex-col items-center gap-7 px-4 sm:px-12 lg:px-24 xl:px-40 pt-30 text-gray-700 dark:text-white"
    >
      <Title
        title="Reach out to us"
        desc="From stategy to execution, we craft digital solutions that move your busines forward."
      />

      <form className="grid sm:grid-cols-2 gap-3 sm:gap-5 max-w-2xl w-full" onSubmit={onSubmit}>
        <div>
          <p className="mb-2 text-sm font-medium">Your name</p>
          <div className="flex pl-3 rounded-lg border border-gray-300 dark:border-gray-600">
            <img src={assets.person_icon}  />
            <input
              type="text"
              placeholder="Enter your name"
              className="w-full p-3 text-sm outline-none"
              required
              name="name"
            />
          </div>
        </div>
        <div>
          <p className="mb-2 text-sm font-medium">Email id</p>
          <div className="flex pl-3 rounded-lg border border-gray-300 dark:border-gray-600">
            <img src={assets.email_icon} alt="" />
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full p-3 text-sm outline-none"
              required
              name="email"
            />
          </div>
        </div>
        <div className="sm:col-span-2">
          <p className="mb-2 text-sm font-medium">Message</p>
          <textarea rows={8} placeholder="Enter your messange " className="w-full p-3 text-sm outline-none rounded-lg border border-gray-300 dark:border-gray-600 " name="message" required/>

        </div>
        <button type="submit" className="w-max flex gap-2 bg-primary text-white text-sm px-10 py-3 rounded-full cursor-pointer hover:scale-103 transition-all">
            submit <img src={assets.arrow_icon} className="w-4" />

        </button>

      </form>
    </div>
  );
};

export default Contactus;
