const artworks = [
    {
      src: "https://tse4.mm.bing.net/th?id=OIP.DLVIjnWP8nlOYPZifuVvQAHaEK&pid=Api&P=0&h=180",
      title: "Art 1",
      description: "Abstract color burst."
    },
    {
      src: "https://tse2.mm.bing.net/th?id=OIP.sTFeeyDgGmmkBkwn765oawHaH0&pid=Api&P=0&h=180",
      title: "Art 2",
      description: "Modern geometric design."
    },
    {
      src: "https://mir-s3-cdn-cf.behance.net/project_modules/max_1200/56e38a90967129.5e25b25b6754c.jpg",
      title: "Art 3",
      description: "Digital surrealism."
    },
    {
        src: "https://cdn.theculturetrip.com/wp-content/uploads/2014/02/23782351913_0aed2b997e_k.jpg",
        title: "Art 4",
        description: "louvre museum paris."
      },
      {
    
      src: "https://wallpapercave.com/wp/wp2665214.jpg",
      title: "Art 5",
      description: "Nature View."
      },
      {
    
      src:  "https://i.pinimg.com/originals/8d/44/44/8d444473477d929dd7705b584e1e69ce.jpg",
      title: "Art 6",
      description: "Princess Cindrella Dress."
      }


  ];
  
  let current = 0;
  
  function updateArt() {
    const artImage = document.getElementById("art-image");
    const artInfo = document.getElementById("art-info");
    const art = artworks[current];
  
    artImage.src = art.src;
    artImage.alt = art.title;
    artInfo.innerHTML = `<strong>${art.title}</strong><br>${art.description}`;
  }
  
  function navigate(direction) {
    if (direction === "next") {
      current = (current + 1) % artworks.length;
    } else {
      current = (current - 1 + artworks.length) % artworks.length;
    }
    updateArt();
  }
  
  document.addEventListener("DOMContentLoaded", updateArt);
  