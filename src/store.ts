export let URL: string = "";

export const changeURL = async (value: string) => {
   URL = `https://tap.az/elanlar?q%5Bkeywords%5D=${value.trim()}&button=&mobile_site=true&keywords_source=typewritten`;
};
