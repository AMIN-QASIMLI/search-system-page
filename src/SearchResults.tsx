import { Flex, Image, Text } from "@chakra-ui/react";
import { useEffect, useState } from "react";
import { URL } from "./store";
import api from "./axios";

interface Products {
  image: string;
  title: string;
  price: string;
  currency: string;
  location: string;
  link: string;
}

export const SearchResults = () => {
  const [products, setProducts] = useState<Products[]>([]);

  useEffect(() => {
    if (!URL) return;

    const fetchProducts = async () => {
      try {
        const res = await api.get("/scrape", {
          params: { url: URL },
        });

        setProducts(res.data);
      } catch (error) {
        console.error("scrape error:", error);
      }
    };

    fetchProducts();
  }, [URL]);

  return (
    <Flex
      p={4}
      gap={4}
      justifyContent="center"
      alignItems="baseline"
      wrap="wrap"
    >
      {products?.map((p, i) => (
        <Flex
          key={i}
          direction="column"
          p={4}
          gap={4}
          justifyContent="center"
          alignItems="center"
          bg="#46444427"
        >
          <Image src={p.image} width={120} />
          <h3>{p.title}</h3>
          <Text>{p.price}</Text>
          <Text>{p.currency}</Text>
          <Text>{p.location}</Text>
          <a href={p.link} target="_blank">
            Elana bax
          </a>
        </Flex>
      ))}
    </Flex>
  );
};
