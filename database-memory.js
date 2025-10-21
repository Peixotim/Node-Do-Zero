export class DatabaseMemory{
  #videos = new Map();

  create(video) { 
    this.#videos.set(video);
  }

  update(id,video){
    this.#videos.get(id)
 
  }
}