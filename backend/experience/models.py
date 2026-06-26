from django.db import models

class Experience(models.Model):
    TYPE_CHOICES = [
        ('professional', 'Professional'),
        ('academic', 'Academic'),
        ('volunteer', 'Volunteer'),
        ('internship', 'Internship'),
    ]

    title = models.CharField(max_length=100)
    company_or_institution = models.CharField(max_length=150)
    type = models.CharField(max_length=20, choices=TYPE_CHOICES, default='professional')
    location = models.CharField(max_length=100, blank=True)
    start_date = models.DateField()
    end_date = models.DateField(null=True, blank=True)
    is_current = models.BooleanField(default=False)
    description = models.TextField()
    technologies = models.CharField(max_length=300, blank=True, help_text="Comma separated")
    order = models.IntegerField(default=0)

    def __str__(self):
        return f"{self.title} at {self.company_or_institution}"

    class Meta:
        ordering = ['-start_date']
