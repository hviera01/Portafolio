import indexPageData from "./pages/indexpage";

const getData = (page) => {
    switch (page) {
        case "/index.html":
            return indexPageData;
        default:
            return indexPageData;
    }
};

export default getData;