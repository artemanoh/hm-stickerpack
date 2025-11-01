import styled from "styled-components";

export const Boxes = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background-color: #fafafa;
  border-radius: 12px;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.1);
  padding: 12px;
  margin: 10px;
  width: 120px;
  cursor: pointer;
  transition: all 0.2s ease-in-out;

  &:hover {
    transform: scale(1.08);
    background-color: #f0f8ff;
  }
`;

export const Image = styled.img`
  width: 80px;
  height: 80px;
  object-fit: contain;
  margin-bottom: 8px;
`;

export const Text = styled.p`
  font-size: 14px;
  color: #333;
  font-weight: 500;
`;

export const Wrapper = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  align-items: center;
  margin-top: 20px;
  width: 1000px;
  margin: 20px auto;
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
`;
