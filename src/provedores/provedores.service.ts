import { Injectable } from '@nestjs/common';
import { Provedor } from './models/Provedor';
import { CreateProvedorDto } from './dto/create-provedor.dto';

@Injectable()
export class ProvedoresService {
    private provedores: Provedor[] = [];
    private idContador: number = 1;

    createProvedor(nuevoProvedor: CreateProvedorDto): Provedor{
        const provedor : Provedor = {
            id: this.idContador,
            nombre: nuevoProvedor.nombre,
            telefono: nuevoProvedor.telefono,
            direccion: nuevoProvedor.direccion,
            ciudad: nuevoProvedor.ciudad
        }

        this.provedores.push(provedor);

        this.idContador += 1;

        return provedor;
    }

    getAllProvedores(): Provedor[]{
        return this.provedores;
    }

    getProvedorById(id: number): Provedor{
        return this.provedores.find((provedor) => provedor.id == id)!;
    }

    updateProvedor(id: number, provedor: CreateProvedorDto): Provedor{
        const provedorUpdate = this.getProvedorById(id);
        if(provedorUpdate){
            provedorUpdate.nombre = provedor.nombre;
            provedorUpdate.telefono = provedor.telefono;
            provedorUpdate.direccion = provedor.direccion;
            provedorUpdate.ciudad = provedor.ciudad;
        }

        return provedorUpdate;
    }

    deleteProvedor(id: number): void{
        this.provedores = this.provedores.filter((provedor)=> provedor.id != id);
    }
}
