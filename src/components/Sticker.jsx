import {Image,Text,Boxes} from "./module.Sticker";

const Sticker = ({ img, label, onClick }) => {
  return (
    <Boxes onClick={() => onClick(label, img)}>
      <Image src={img} alt={label} />
      <Text>{label}</Text>
    </Boxes>
  );
};

export default Sticker;
