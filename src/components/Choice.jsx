import {Container, Box} from "./module.Choice"

const Choice = ({ label, img }) => {
  return (
    <Container>
      {label ? (
        <Box>
          <p>You selected: {label}</p>
          <img src={img} alt={label} />
        </Box>
      ) : (
        <Box>
          <p>Choose your sticker!</p>
        </Box>
      )}
    </Container>
  );
};

export default Choice;
