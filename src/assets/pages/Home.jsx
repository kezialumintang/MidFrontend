import profile from "../assetsphoto/profile.jpg";

function Home() {
  return (
    <section className="flex flex-col items-center justify-center text-center py-12 px-6 bg-gradient-to-b from-pink-100 to-white min-h-[80vh]">
      <img
        src= {profile}
        className="rounded-full shadow-xl w-52 h-52 object-cover border-4 border-pink-300 mb-6"
      />

      <h2 className="text-4xl font-bold text-gray-800 mb-2">
        Hello!!! My name is
        <h3>Kezia Kireina Emie Lumintang</h3>
      </h2>

      <p className="text-gray-700 text-lg max-w-xl leading-relaxed">
        I am currently a fifth-semester student at Klabat University, majoring in Information Systems.
        This portfolio website is a project assigned by my Front-End Development lecturer as part of my coursework. Through this project, I aim to showcase my skills, creativity, and growing passion for technology and design.
      </p>
    </section>
  );
}

export default Home;
