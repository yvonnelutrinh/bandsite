class BandSiteApi {
  constructor(apiKey) {
    this.apiKey = apiKey;
    this.baseUrl = "https://unit-2-project-api-25c1595833b2.herokuapp.com/";
  }
  async postComment(name, comment) {
    try {
      const response = await axios.post(
        this.baseUrl + "comments?api_key=" + this.apiKey,
        {
          name: name,
          comment: comment,
        }
      );
      console.log(response);
      return response.data;
    } catch (error) {
      console.error("Error: ", error);
    }
  }
  async getComments() {
    try {
      const response = await axios.get(
        this.baseUrl + "comments?api_key=" + this.apiKey
      );
      return response.data.sort((commentA, commentB) => {
        if (commentA.timestamp < commentB.timestamp) {
          return 1;
        }
        if (commentA.timestamp > commentB.timestamp) {
          return -1;
        }
      });
    } catch (error) {
      console.error("Error: ", error);
    }
  }
  async getShows() {
    try {
      const response = await axios.get(
        this.baseUrl + "showdates?api_key=" + this.apiKey
      );
      console.log(response);
      return response.data;
    } catch (error) {
      console.error("Error: ", error);
    }
  }
}

export default BandSiteApi;
