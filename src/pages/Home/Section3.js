import React from 'react'
import { Container, Row, Col } from 'react-bootstrap';
import Image1 from "../../Assets/menu/burger-11.jpg";
import Image2 from "../../Assets/menu/burger-12.jpg";
import Image3 from "../../Assets/menu/burger-13.jpg";
import Image4 from "../../Assets/menu/burger-14.jpg";
import Image5 from "../../Assets/menu/burger-15.jpg";
import Image6 from "../../Assets/menu/burger-16.jpg";
import Image7 from "../../Assets/menu/burger-17.jpg";
import Image8 from "../../Assets/menu/burger-18.jpg";
import Cards from '../../components/Cards';

const mockData = [
    {
      id: "0001",
      image: Image1,
      title: "Crispy Chicken",
      paragraph: "Chicken breast, chilli sauce, tomatoes, pickles, coleslaw",
      rating: 5,
      price: 999,
    },
    {
      id: "0002",
      image: Image2,
      title: "Ultimate Bacon",
      paragraph: "House patty, cheddar cheese, bacon, onion, mustard",
      rating: 4.5,
      price: 979,
    },
    {
      id: "0003",
      image: Image3,
      title: "Black Sheep",
      paragraph: "American cheese, tomato relish, avocado, lettuce, red onion",
      rating: 4,
      price: 780,
    },
    {
      id: "0004",
      image: Image4,
      title: "Vegan Burger",
      paragraph: "House patty, cheddar cheese, bacon, onion, mustard",
      rating: 3.5,
      price: 750,
    },
    {
      id: "0005",
      image: Image5,
      title: "Double Burger",
      paragraph: "2 patties, cheddar cheese, mustard, pickles, tomatoes",
      rating: 3.0,
      price: 899,
    },
    {
      id: "0006",
      image: Image6,
      title: "Turkey Burger",
      paragraph: "Turkey, cheddar cheese, onion, lettuce, tomatoes, pickles",
      rating: 3,
      price: 900,
    },
    {
      id: "0007",
      image: Image7,
      title: "Smokey House",
      paragraph: "patty, cheddar cheese, onion, lettuce, tomatoes, pickles",
      rating: 2.5,
      price: 959,
    },
    {
      id: "0008",
      image: Image8,
      title: "Classic Burger",
      paragraph: "cheddar cheese, ketchup, mustard, pickles, onion",
      rating: 2.0,
      price: 810,
    },
];

export default function Section3() {
  return (
   <section classname="menu_section">
    <Container>
        <Row>
        <Col lg={{span: 8, offset:2}}>
         <h2>OUR CRAZY BURGERS</h2>
         <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
         </p>
        </Col>
        </Row>
        <Row>
            {mockData.map((cardData, index) => (
                <Cards 
                key={index}
                image={cardData.image}
                rating={cardData.rating}
                title={cardData.title}
                paragragh={cardData.paragraph}
                price={cardData.price}
                //renderRatingIcons={renderRatingIcons}
                />
            ) 
            )}
        </Row>

    </Container>
   </section>
  )
}

