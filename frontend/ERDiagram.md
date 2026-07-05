Organization
    |
    |----< Project
                |
                |----< Queue
                        |
                        |----< Job
                                    |
                                    |----< JobExecution
                                    |
                                    |----< JobLog
                                    |
                                    |----< DeadLetterQueue

Worker
    |
    |----< WorkerHeartbeat
    |
    |----< JobExecution