import './Cards.css';

export function Cards(props) {
  return <div id="main">
     <img src={props.img}/>
    <p>Name: {props.name}</p>
     <p>FIO: {props.fio}</p>
     <p>Producer: {props.producer}</p>
     <p>RelYear: {props.relyear}</p>
     <p>Studio: {props.studio}</p>
  </div>
};

export function Group(props)
{
  return <div id = "container">
    <Cards img = 'Alien.jpeg' name = 'Alien' fio = 'Alien' producer = 'Gordon Carroll, David Giler, and Walter Hill' relyear = 'June 22, 1979' studio = '20th Century Fox'/>
    <Cards img = 'Avatar.jpeg' name = 'Avatar' fio = 'Avatar' producer = 'Jon Landau' relyear = 'December 17, 2009' studio = 'Lightstorm Entertainment'/>
    <Cards img = 'Aven.jpeg' name = 'Avengers' fio = 'Avengers. End Game' producer = 'Kevin Feige' relyear = 'April 25, 2019' studio = 'Marvel'/>
     
  </div>
}
