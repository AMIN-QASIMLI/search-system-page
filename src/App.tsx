import { Button, Flex, Input } from "@chakra-ui/react";
import { useState } from "react";
import { FaSearch } from "react-icons/fa";
import { changeURL } from "./store";
import { SearchResults } from "./SearchResults";

export const App = () => {
  const [inputValue, setInputValue] = useState<string>("");

  const handleSearchButtonClick = () => {
    changeURL(inputValue);
  };

  return (
    <Flex
      justifyContent={"center"}
      alignItems={"center"}
      direction={"column"}
      gap={8}
      p={8}
      w={"100%"}
      minH={"100vh"}
    >
      <Flex
        justifyContent={"center"}
        alignItems={"center"}
        gap={2}
        p={4}
        minW={"300px"}
      >
        <Input
          placeholder="Search whatever you want..."
          type="string"
          value={inputValue}
          onKeyDown={(k) => {
            if (k.key === "Enter") handleSearchButtonClick();
          }}
          onChange={(e) => {
            const v = e.target.value;
            setInputValue(v);
            changeURL(v);
          }}
        />
        <Button onClick={handleSearchButtonClick}>
          <FaSearch />
        </Button>
      </Flex>
      <SearchResults />
    </Flex>
  );
};
