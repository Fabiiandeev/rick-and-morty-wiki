function CharacterCard({name, image}){
  return(
    <div>
      <img 
        src={image} 
        alt={name}
        width="150" 
      />

      <h3> {name} </h3>
    </div>
  );
}

export default CharacterCard;