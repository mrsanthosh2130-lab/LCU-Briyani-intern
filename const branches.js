const cityData = {

    chennai:{
        name:"LCU Briyani - Chennai",
        address:"Anna Nagar, Chennai",
        phone:"+91 98765 11111",
        special:"Chicken Dum Briyani",
        image:"https://nikaabriyani.com/public/images/blog/online-order.jpg",
        map:"https://maps.google.com/?q=Anna+Nagar+Chennai"
    },

    madurai:{
        name:"LCU Briyani - Madurai",
        address:"KK Nagar, Madurai",
        phone:"+91 98765 22222",
        special:"Madurai Mutton Briyani",
        image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS50Pw9ILYap_2eMmJJbdCA54GKppqN5SJuHw&s",
        map:"https://maps.google.com/?q=KK+Nagar+Madurai"
    },

    trichy:{
        name:"LCU Briyani - Trichy",
        address:"Cantonment, Trichy",
        phone:"+91 98765 33333",
        special:"Bucket Briyani",
        image:"https://images.unsplash.com/photo-1599043513900-ed6fe01d3833?w=1200",
        map:"https://maps.google.com/?q=Cantonment+Trichy"
    },

    salem:{
        name:"LCU Briyani - Salem",
        address:"Five Roads, Salem",
        phone:"+91 98765 44444",
        special:"Salem Chicken Briyani",
        image:"https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=1200",
        map:"https://maps.google.com/?q=Five+Roads+Salem"
    },

    coimbatore:{
        name:"LCU Briyani - Coimbatore",
        address:"RS Puram, Coimbatore",
        phone:"+91 98765 55555",
        special:"Coimbatore Dum Briyani",
        image:"https://images.unsplash.com/photo-1512058564366-18510be2db19?w=1200",
        map:"https://maps.google.com/?q=RS+Puram+Coimbatore"
    }

};

function showCity(city){

    const data = cityData[city];

    document.getElementById("cityName").textContent = data.name;
    document.getElementById("cityAddress").textContent = data.address;
    document.getElementById("cityPhone").textContent = data.phone;
    document.getElementById("citySpecial").textContent = data.special;
    document.getElementById("cityImage").src = data.image;
    document.getElementById("cityMap").href = data.map;

    document.getElementById("details").style.display = "block";

    document.getElementById("details").scrollIntoView({
        behavior:"smooth"
    });
}