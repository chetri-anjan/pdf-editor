<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('pdf_pdf_edits', function (Blueprint $table) {
            $table->id();
            $table->foreignId('pdf_document_id') ->constrained()->cascadeOnDelete();
            $table->integer('page_number');
            $table->enum('type', [
                            'text',
                            'signature',
                            'image',
                            'highlight']);

            $table->decimal('x_position', 8, 2);
            $table->decimal('y_position', 8, 2);

            $table->text('content')->nullable();

            $table->json('properties')->nullable();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('pdf_pdf_edits');
    }
};
