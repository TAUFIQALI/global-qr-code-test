interface TypeI {
  id: string;
  name: string;
}

export interface CreateTypeI {
  name: string;
}

export interface UpdateTypeI {
  id: string;
  name?: string;
}

export default TypeI;
