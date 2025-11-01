import Sticker from "./Sticker";
import stickers from "../stickers.json";
import { Component } from "react";
import Choice from "./Choice";
import {Wrapper} from "./module.Sticker"
class StickerList extends Component {
  state = {
    selected: null,
    image: null,
  };

  handleClick = (label, img) => {
    this.setState({ selected: label, image: img });
  };
  render() {
    return (
      <Wrapper>
        {stickers.map((sticker) => (
          <Sticker
            key={sticker.label}
            img={sticker.img}
            label={sticker.label}
            onClick={this.handleClick}
          />
        ))}
        <Choice label={this.state.selected} img={this.state.image} />
      </Wrapper>
    );
  }
}

export default StickerList;
