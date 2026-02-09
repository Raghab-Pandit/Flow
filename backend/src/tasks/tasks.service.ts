import { Inject, Injectable } from '@nestjs/common';
import { Pool } from 'pg';

@Injectable()
export class TasksService {
    constructor(
        @Inject('PG_POOL') private readonly pool : Pool
    ) {}

    async findAll(){
        const { rows } = await this.pool.query('SELECT * FROM tasks')
        return rows
    }

    async createData(task : String , date : Date){
        const { rows } = await this.pool.query('INSERT INTO tasks(task, date) VALUES ($1, $2)', [task, date])
        return rows;
    }
}
