import React from "react";
import img1 from "../assets/img1.webp";
import img2 from "../assets/img2.webp";
import img3 from "../assets/img3.webp";
import img4 from "../assets/img4.webp";
import img5 from "../assets/img5.webp";
import img6 from "../assets/img6.webp";
import img7 from "../assets/img7.webp";
import img8 from "../assets/img8.webp";
import img9 from "../assets/img9.webp";
import img10 from "../assets/img10.webp";
import img11 from "../assets/img11.webp";
import img12 from "../assets/img12.webp";
import img13 from "../assets/img13.webp";
import img14 from "../assets/img14.webp";
import img15 from "../assets/img15.webp";
import InfiniteMenu from "@/components/InfiniteMenu";

const Films = () => {
  const items = [
    {
      image: img1,
      link: "/film/1",
      title: "Title 1",
      description: "Click and drag to explore more!",
    },
    {
      image: img2,
      link: "/film/2",
      title: "Title 2",
      description: "Click and drag to explore more!",
    },
    {
      image: img3,
      link: "/film/3",
      title: "Title 3",
      description: "Click and drag to explore more!",
    },
    {
      image: img4,
      link: "/film/4",
      title: "Title 4",
      description: "Click and drag to explore more!",
    },
    {
      image: img5,
      link: "/film/5",
      title: "Title 5",
      description: "Click and drag to explore more!",
    },
    {
      image: img6,
      link: "/film/6",
      title: "Title 6",
      description: "Click and drag to explore more!",
    },
    {
      image: img7,
      link: "/film/7",
      title: "Title 7",
      description: "Click and drag to explore more!",
    },
    {
      image: img8,
      link: "/film/8",
      title: "Title 8",
      description: "Click and drag to explore more!",
    },
    {
      image: img9,
      link: "/film/9",
      title: "Title 9",
      description: "Click and drag to explore more!",
    },
    {
      image: img10,
      link: "/film/10",
      title: "Title 10",
      description: "Click and drag to explore more!",
    },
    {
      image: img11,
      link: "/film/11",
      title: "Title 11",
      description: "Click and drag to explore more!",
    },
    {
      image: img12,
      link: "/film/12",
      title: "Title 12",
      description: "Click and drag to explore more!",
    },
    {
      image: img13,
      link: "/film/13",
      title: "Title 13",
      description: "Click and drag to explore more!",
    },
    {
      image: img14,
      link: "/film/14",
      title: "Saheba and Dev",
      description: "Click and drag to explore more!",
    },
    {
      image: img15,
      link: "/film/15",
      title: "Title 15",
      description: "Click and drag to explore more!",
    },
  ];
  return (
    <div>
      <div className="h-screen text-white" style={{ position: "relative" }}>
        <InfiniteMenu items={items} />
      </div>
    </div>
  );
};

export default Films;
